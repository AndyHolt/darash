import { CORPUS_LIST, type CorpusId } from "@/bible/corpora";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface CorpusTabsProps {
  value: CorpusId;
  onChange: (id: CorpusId) => void;
}

// The picker's top-level choice: which corpus (text-family) to browse. Sits
// above the book grid at the book step; switching it swaps the book list and
// the destination route. A segmented single-select — never empty, so the guard
// ignores Radix's deselect-to-"" event.
export function CorpusTabs({ value, onChange }: CorpusTabsProps) {
  return (
    <ToggleGroup
      type="single"
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next as CorpusId);
      }}
      variant="outline"
      spacing={0}
      className="mb-2 w-full items-stretch"
    >
      {CORPUS_LIST.map((corpus) => (
        // The default `outline` border uses `border-input`, which is the same
        // token as the popover background in the light theme (both vellum-input)
        // — so it's invisible there. Override to the `border` token, which is
        // meant to delineate against surfaces. (twMerge drops `border-input`.)
        <ToggleGroupItem
          key={corpus.id}
          value={corpus.id}
          className="h-auto min-h-8 min-w-0 flex-1 border-border py-1 text-center whitespace-normal"
        >
          {corpus.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
