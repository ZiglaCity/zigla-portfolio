"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  Calendar,
  Clock,
  Tag,
  ArrowLeft,
  Twitter,
  Linkedin,
  Facebook,
  Copy,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  // MessageCircle,
} from "lucide-react";
import { getBlogBySlug } from "@@/data/blogs";
import ClientWrapper from "@@/components/ClientWrapper";
import ThemeToggle from "@@/components/ui/ThemeToggle";
import BlogInteractions from "@@/components/blog/BlogInteractions";
import Image from "next/image";

export default function BlogPostClient({ slug_ }: { slug_?: string | null }) {
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{
    images: { src: string; alt: string }[];
    index: number;
  } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const params = useParams();
  const slug = params?.slug || slug_ || "";

  const blog = getBlogBySlug(slug as string);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `Check out "${blog?.title}" by Zigla City`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        shareText,
      )}&url=${encodeURIComponent(shareUrl)}`,
      "_blank",
    );
  };

  const shareOnLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        shareUrl,
      )}`,
      "_blank",
    );
  };

  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        shareUrl,
      )}`,
      "_blank",
    );
  };

  function moveLightbox(direction: number) {
    setLightbox((current) => {
      if (!current || current.images.length < 2) {
        return current;
      }

      return {
        ...current,
        index:
          (current.index + direction + current.images.length) %
          current.images.length,
      };
    });
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightbox(null);
      } else if (event.key === "ArrowLeft") {
        moveLightbox(-1);
      } else if (event.key === "ArrowRight") {
        moveLightbox(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox]);

  useEffect(() => {
    if (!lightbox) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [lightbox]);

  // Tag each photo album with its lead image's orientation so the CSS can
  // choose a collage layout that doesn't crop a portrait photo into a banner.
  useEffect(() => {
    const grids = contentRef.current?.querySelectorAll<HTMLElement>(
      ".story-album-grid",
    );
    if (!grids) {
      return;
    }

    const cleanups: (() => void)[] = [];
    grids.forEach((grid) => {
      const lead = grid.querySelector("img");
      if (!lead) {
        return;
      }

      const applyOrientation = () => {
        if (lead.naturalWidth && lead.naturalHeight) {
          grid.dataset.lead =
            lead.naturalHeight > lead.naturalWidth ? "portrait" : "landscape";
        }
      };

      if (lead.complete) {
        applyOrientation();
      } else {
        lead.addEventListener("load", applyOrientation, { once: true });
        cleanups.push(() =>
          lead.removeEventListener("load", applyOrientation),
        );
      }
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [blog?.slug]);

  const normalizeImageSrc = (src: string) => {
    try {
      return new URL(src).pathname;
    } catch {
      return src;
    }
  };

  const openLightbox = (src: string, alt: string) => {
    setLightbox({
      images: [{ src: normalizeImageSrc(src), alt }],
      index: 0,
    });
  };

  const handleContentImageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const imageElement = target.closest("img") as HTMLImageElement | null;

    if (!imageElement) {
      return;
    }

    const gallery = imageElement.closest(".story-album");
    const images = Array.from(
      gallery?.querySelectorAll("img") ??
        contentRef.current?.querySelectorAll("img") ??
        [],
    ).map((image) => ({
      src: normalizeImageSrc(image.src),
      alt: image.alt || blog?.title || "Image",
    }));
    const index = images.findIndex(
      (image) => image.src === normalizeImageSrc(imageElement.src),
    );

    setLightbox({ images, index: index >= 0 ? index : 0 });
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(distance) >= 50) {
      moveLightbox(distance > 0 ? -1 : 1);
    }
  };

  // const shareOnTelegram = () => {
  //   window.open(
  //     `https://t.me/share/url?url=${encodeURIComponent(
  //       shareUrl
  //     )}&text=${encodeURIComponent(shareText)}`,
  //     "_blank"
  //   );
  // };

  if (!blog) {
    return (
      <ClientWrapper>
        <div className="min-h-screen bg-[rgb(var(--background))] flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl font-bold text-[rgb(var(--foreground))] mb-4">
              Blog Not Found
            </h1>
            <p className="text-[rgb(var(--muted))] mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <a
              href="/blogs"
              className="inline-flex items-center px-6 py-3 bg-cyan-500 dark:bg-cyan-400 text-white dark:text-[rgb(var(--foreground))] rounded-lg hover:bg-cyan-600 dark:hover:bg-cyan-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blogs
            </a>
          </div>
        </div>
      </ClientWrapper>
    );
  }

  return (
    <ClientWrapper>
      <div className="min-h-screen bg-[rgb(var(--background))]">
        <ThemeToggle />

        <div className=" py-16  bg-[rgb(var(--header-bg))]">
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <a
              href="/blogs"
              className="inline-flex items-center text-cyan-500 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blogs
            </a>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[rgb(var(--muted))] mb-6">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" /> {blog.date}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" /> {blog.readTime}
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[rgb(var(--foreground))] mb-6 leading-tight">
              {blog.title}
            </h1>
            <p className="text-xl text-[rgb(var(--muted))] mb-8 leading-relaxed">
              {blog.excerpt}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[rgb(var(--card-bg))] text-[rgb(var(--muted))] border border-[rgb(var(--card-border))]"
                >
                  <Tag className="w-3 h-3 mr-1" /> {tag}
                </span>
              ))}
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-sm text-[rgb(var(--muted))]">Share:</span>
              <button
                onClick={shareOnFacebook}
                className="p-2 bg-[rgb(var(--card-bg))] rounded-lg border border-[rgb(var(--card-border))] hover:bg-[rgb(var(--background))] transition-colors"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-4 h-4 text-blue-500" />
              </button>
              {/* <button
                onClick={shareOnTelegram}
                className="p-2 bg-[rgb(var(--card-bg))] rounded-lg border border-[rgb(var(--card-border))] hover:bg-[rgb(var(--background))] transition-colors"
                aria-label="Share on Telegram"
              >
                <MessageCircle className="w-4 h-4 text-blue-600" />
              </button> */}
              <button
                onClick={shareOnTwitter}
                className="p-2 bg-[rgb(var(--card-bg))] rounded-lg border border-[rgb(var(--card-border))] hover:bg-[rgb(var(--background))] transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-4 h-4 text-blue-500" />
              </button>
              <button
                onClick={shareOnLinkedIn}
                className="p-2 bg-[rgb(var(--card-bg))] rounded-lg border border-[rgb(var(--card-border))] hover:bg-[rgb(var(--background))] transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
              </button>
              <button
                onClick={copyToClipboard}
                className="p-2 bg-[rgb(var(--card-bg))] rounded-lg border border-[rgb(var(--card-border))] hover:bg-[rgb(var(--background))] transition-colors"
                aria-label="Copy link"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-[rgb(var(--muted))]" />
                )}
              </button>
            </div>
          </div>
        </div>

        {blog.image && (
          <div
            className="blog-hero-image max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative w-full"
            style={{ aspectRatio: "16 / 10" }}
          >
            <button
              type="button"
              onClick={() => openLightbox(blog.image, blog.title)}
              className="group block h-full w-full"
              aria-label={`Open ${blog.title} image`}
            >
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="rounded-xl border border-[rgb(var(--card-border))] object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw"
                priority
              />
            </button>
          </div>
        )}

        {/* Blog Content */}
        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: blog.content }}
                className="blog-content"
                ref={contentRef}
                onClick={handleContentImageClick}
              />
              <BlogInteractions slug={blog.slug} />
            </div>
          </div>
        </div>

        {lightbox && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-transparent p-2 backdrop-blur-sm sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.images[lightbox.index].alt}
            onClick={() => setLightbox(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="relative flex h-full w-full items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute right-2 top-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgb(var(--card-border))] bg-[rgb(var(--background))]/85 text-[rgb(var(--foreground))] shadow-lg transition-colors hover:bg-[rgb(var(--background))]"
                aria-label="Close image viewer"
              >
                <X className="h-5 w-5" />
              </button>

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => moveLightbox(-1)}
                    className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgb(var(--card-border))] bg-[rgb(var(--background))]/85 text-[rgb(var(--foreground))] shadow-lg transition-colors hover:bg-[rgb(var(--background))]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveLightbox(1)}
                    className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgb(var(--card-border))] bg-[rgb(var(--background))]/85 text-[rgb(var(--foreground))] shadow-lg transition-colors hover:bg-[rgb(var(--background))]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <span className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[rgb(var(--background))]/85 px-3 py-1 text-xs text-[rgb(var(--foreground))]">
                    {lightbox.index + 1} / {lightbox.images.length}
                  </span>
                </>
              )}

              <Image
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].alt}
                width={2400}
                height={1800}
                className="max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] object-contain sm:max-h-[calc(100vh-2rem)] sm:max-w-[calc(100vw-2rem)]"
                sizes="100vw"
                priority
              />
            </div>
          </div>
        )}

        <div className="bg-[rgb(var(--card-bg))] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-[rgb(var(--foreground))] mb-4">
              Enjoyed this post?
            </h2>
            <p className="text-xl text-[rgb(var(--muted))] mb-8">
              Let's connect and discuss more about technology, security, and
              innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-cyan-500 dark:bg-cyan-400 text-white dark:text-[rgb(var(--foreground))] rounded-lg font-semibold hover:bg-cyan-600 dark:hover:bg-cyan-300 transition-colors"
              >
                Get In Touch
              </a>
              <a
                href="/blogs"
                className="px-8 py-4 border-2 border-[rgb(var(--card-border))] text-[rgb(var(--muted))] rounded-lg font-semibold hover:border-cyan-500 hover:text-cyan-500 dark:hover:border-cyan-400 dark:hover:text-cyan-400 transition-colors"
              >
                Read More Posts
              </a>
            </div>
          </div>
        </div>
      </div>
    </ClientWrapper>
  );
}
