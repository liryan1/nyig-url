import { prisma } from "@/lib/prisma";
import { toBase62 } from "@/lib/base62";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { url } = await req.json();

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    let counter = await prisma.counter.findFirst();
    if (!counter) {
      counter = await prisma.counter.create({ data: { count: 1 } });
    } else {
      counter = await prisma.counter.update({
        where: { id: counter.id },
        data: { count: { increment: 1 } },
      });
    }

    const shortUrl = toBase62(counter.count);

    const newUrl = await prisma.url.create({
      data: {
        original: url,
        short: shortUrl,
      },
    });

    return NextResponse.json({ shortUrl: newUrl.short }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
