import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BookCard } from "@/components/BookCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const books = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop",
    status: "available" as const,
    isbn: "978-0132350884",
    shelf: "4A-12",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    status: "reserved" as const,
    isbn: "978-0735211292",
    shelf: "2B-08",
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas Cormen",
    cover: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=400&fit=crop",
    status: "available" as const,
    isbn: "978-0262033848",
    shelf: "12C-01",
  },
  {
    title: "Deep Learning",
    author: "Ian Goodfellow",
    cover: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=300&h=400&fit=crop",
    status: "borrowed" as const,
    isbn: "978-0262035613",
    shelf: "7D-15",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=400&fit=crop",
    status: "available" as const,
    isbn: "978-0465050659",
    shelf: "3A-22",
  },
  {
    title: "Design Patterns",
    author: "Gang of Four",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    status: "overdue" as const,
    isbn: "978-0201633610",
    shelf: "5B-03",
  },
];

export default function SearchBooks() {
  const [query, setQuery] = useState("");
  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Search Books</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse the university collection of 842,109 volumes.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, author, ISBN..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="available">Available</SelectItem>
            <SelectItem value="reserved">Reserved</SelectItem>
            <SelectItem value="borrowed">Borrowed</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="cs">Computer Science</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="psychology">Psychology</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" className="shrink-0">
          <SlidersHorizontal className="h-4 w-4" />
        </Button>
      </div>

      {/* Results */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground tabular">
          {filtered.length} results
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {filtered.map((book) => (
          <BookCard key={book.isbn} {...book} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 pt-4">
        <Button variant="outline" size="sm" disabled>Previous</Button>
        <Button variant="default" size="sm" className="tabular">1</Button>
        <Button variant="outline" size="sm" className="tabular">2</Button>
        <Button variant="outline" size="sm" className="tabular">3</Button>
        <Button variant="outline" size="sm">Next</Button>
      </div>
    </div>
  );
}
