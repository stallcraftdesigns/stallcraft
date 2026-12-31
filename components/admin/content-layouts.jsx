import { EyeOff, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { isLive } from "./content-types";
import { ago, toDate } from "./lib/dates";
import { StoredImage } from "./stored-image";

/*
 * One layout per kind of content, each shaped by what has to be judged: slides
 * and stands by their picture, services by their text, brands by their logo and
 * testimonials by what they say. CONTENT_TYPES picks one by name.
 */

function Controls({ item, name, actions, compact, className }) {
  const live = isLive(item);
  return (
    <div className={cn("flex items-center", className)}>
      <Switch
        checked={live}
        disabled={actions.switching.includes(item.id)}
        onCheckedChange={(next) => actions.setLive(item, next)}
        aria-label={`Show ${name} on the website`}
      />
      {!compact && (
        <span aria-hidden className={cn("ml-2.5 text-sm", !live && "text-muted")}>
          {live ? "Shown" : "Hidden"}
        </span>
      )}
      <span className="-mr-2 ml-auto flex">
        <Button variant="ghost" size="icon" aria-label={`Edit ${name}`} title="Edit" onClick={() => actions.edit(item)}>
          <Pencil />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-danger-light hover:text-danger"
          aria-label={`Delete ${name}`}
          title="Delete"
          onClick={() => actions.remove(item)}
        >
          <Trash2 />
        </Button>
      </span>
    </div>
  );
}

/** The picture opens the editor too, since that is what people click. */
function Picture({ item, type, sizes, actions, className }) {
  const live = isLive(item);
  return (
    // A mouse shortcut only: the Edit button beside it does the same for everyone else.
    <div className={cn("relative cursor-pointer", className)} onClick={() => actions.edit(item)}>
      <StoredImage src={item.image} spec={type.image} sizes={sizes} className={cn(!live && "opacity-40 grayscale")} />
      {!live && (
        <span aria-hidden className="absolute bottom-0 left-0 flex items-center gap-1.5 bg-ink py-1 pr-3 pl-2 text-sm font-semibold text-white">
          <EyeOff className="size-4" />
          Hidden
        </span>
      )}
    </div>
  );
}

function Slides({ items, type, nameOf, actions }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 xl:grid-cols-2">
      {items.map((item) => (
        <li key={item.id}>
          <Picture item={item} type={type} actions={actions} sizes="(min-width: 80rem) 36rem, 100vw" />
          <h2 className="heading mt-4 text-2xl break-words">{nameOf(item)}</h2>
          <Controls item={item} name={nameOf(item)} actions={actions} className="mt-1.5" />
        </li>
      ))}
    </ul>
  );
}

function Gallery({ items, type, nameOf, groupLabel, actions }) {
  return (
    <ul className="grid grid-cols-1 gap-x-4 gap-y-8 min-[30rem]:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="min-w-0">
          <Picture item={item} type={type} actions={actions} sizes="(min-width: 80rem) 24rem, (min-width: 30rem) 50vw, 100vw" />
          <h2 className="mt-2.5 text-base font-bold break-words">{nameOf(item)}</h2>
          <p className="text-muted">{groupLabel(item)}</p>
          <Controls item={item} name={nameOf(item)} actions={actions} className="mt-0.5" />
        </li>
      ))}
    </ul>
  );
}

function Articles({ items, type, nameOf, actions }) {
  return (
    <ul className="grid gap-12">
      {items.map((item) => (
        <li key={item.id} className="grid items-start gap-x-8 gap-y-4 md:grid-cols-[minmax(14rem,2fr)_minmax(0,3fr)]">
          <Picture item={item} type={type} actions={actions} sizes="(min-width: 48rem) 28rem, 100vw" />
          <div className="max-w-[65ch] min-w-0">
            <h2 className="heading text-2xl break-words">{nameOf(item)}</h2>
            <p className={cn("mt-3 text-base font-semibold", !item.shortDescription && "font-normal text-muted")}>
              {item.shortDescription || "No short description."}
            </p>
            <p className={cn("mt-2 line-clamp-5 whitespace-pre-line", !item.longDescription && "text-muted")}>
              {item.longDescription || "No full description, so the service’s own page has no text."}
            </p>
            <Controls item={item} name={nameOf(item)} actions={actions} className="mt-3" />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Logos({ items, type, nameOf, actions }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
      {items.map((item) => (
        <li key={item.id} className="min-w-0">
          <Picture item={item} type={type} actions={actions} sizes="16rem" />
          <h2 className="mt-2 truncate font-semibold" title={nameOf(item)}>
            {nameOf(item)}
          </h2>
          <Controls item={item} name={nameOf(item)} actions={actions} compact />
        </li>
      ))}
    </ul>
  );
}

function Quotes({ items, nameOf, actions }) {
  // Hidden ones are usually waiting to be read, so they come first.
  const ordered = [...items].sort((a, b) => isLive(a) - isLive(b));
  return (
    <ul className="gap-x-10 xl:columns-2">
      {ordered.map((item) => (
        <li key={item.id} className="mb-10 break-inside-avoid">
          <figure className={cn("border-l-4 py-1 pl-5", isLive(item) ? "border-orange" : "border-line")}>
            <blockquote className="text-lg leading-relaxed break-words whitespace-pre-line">{item.message}</blockquote>
            <figcaption className="mt-3">
              <span className="font-bold">{nameOf(item)}</span>
              <span className="block break-words text-muted">
                {item.email || "No email given"}
                {toDate(item.createdOn) && <span className="block text-sm">Received {ago(toDate(item.createdOn))}</span>}
              </span>
            </figcaption>
            <Controls item={item} name={nameOf(item)} actions={actions} className="mt-2" />
          </figure>
        </li>
      ))}
    </ul>
  );
}

const LAYOUTS = { slides: Slides, gallery: Gallery, articles: Articles, logos: Logos, quotes: Quotes };

export function ContentLayout({ type, ...props }) {
  const Layout = LAYOUTS[type.layout];
  return <Layout type={type} {...props} />;
}

const SKELETON_GRIDS = {
  slides: "gap-6 xl:grid-cols-2",
  gallery: "gap-x-4 gap-y-8 min-[30rem]:grid-cols-2 xl:grid-cols-3",
  articles: "gap-12 md:grid-cols-[minmax(14rem,2fr)_minmax(0,3fr)]",
  logos: "grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6",
  quotes: "gap-10 xl:grid-cols-2",
};

export function ContentSkeleton({ type }) {
  const ratio = type.image ? `${type.image.width} / ${type.image.height}` : "5 / 2";
  return (
    <div role="status" aria-label={`Loading ${type.title.toLowerCase()}`} className={cn("grid", SKELETON_GRIDS[type.layout])}>
      {Array.from({ length: type.layout === "logos" ? 8 : 4 }, (_, index) => (
        <Skeleton key={index} style={{ aspectRatio: ratio }} />
      ))}
    </div>
  );
}
