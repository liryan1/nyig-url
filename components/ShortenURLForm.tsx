"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CheckIcon, CopyIcon, LinkIcon, Loader2Icon } from "lucide-react";

const formSchema = z.object({
  url: z.url({
    message: "Please enter a valid URL.",
  }),
});

export function ShortenURLForm() {
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setError(null);
    setShortUrl(null);
    setCopied(false); // Reset copied state on new submission

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: values.url }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to shorten URL");
      }

      const data = await response.json();
      const fullShortUrl = `${window.location.origin}/${data.shortUrl}`;
      setShortUrl(fullShortUrl);
    } catch (error: unknown) {
      setError((error as { message: string })?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    }
  };

  return (
    <div className="w-full">
      <Form {...form}>
        {error && <p className="mt-4 text-destructive">{error}</p>}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="url"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com" {...field} />
                </FormControl>
                <FormDescription>
                  Enter the URL you want to shorten
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? <Loader2Icon className="mr-0.5 h-4 w-4 animate-spin" />
              : <LinkIcon className="mr-0.5 h-4 w-4" />}
            {loading ? "Shortening..." : "Shorten"}
          </Button>
        </form>
      </Form>
      {shortUrl && (
        <div className="mt-6 rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
          <div className="space-y-2">
            <h3 className="text-lg font-medium">Your shortened URL</h3>
            <div className="flex items-center justify-between">
              <a
                href={shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {shortUrl}
              </a>
              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
              >
                {copied ? (
                  <CheckIcon className="mr-0.5 h-4 w-4 text-green-500" />
                ) : (
                  <CopyIcon className="mr-0.5 h-4 w-4" />
                )}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
