import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";

async function getUrl(short: string) {
  const url = await prisma.url.findUnique({
    where: {
      short,
    },
  });

  return url;
}

export default async function ShortPage({
  params,
}: {
  params: Promise<{ short: string }>;
}) {
  const { short } = await params;
  const url = await getUrl(short);

  if (url) {
    redirect(url.original);
  }

  notFound();
}
