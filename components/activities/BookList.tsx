"use client";

import { useState } from "react";
import { Book } from "@/types/types";
import BookCard from "../books/BookCard";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type UserActivityType = {
  currentlyReading: string[];
  wantToRead: string[];
  finished: string[];
};

type BookListProps = {
  activity: UserActivityType;
  books: Book[];
  setActivity: (activity: UserActivityType) => void;
};

const columns: (keyof UserActivityType)[] = ["currentlyReading", "wantToRead", "finished"];

export default function BookList({ activity, books, setActivity }: BookListProps) {
  const [activeBook, setActiveBook] = useState<Book | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const getBooksByIds = (ids: string[]) => books.filter(b => ids.includes(b.id));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveBook(null);
    if (!over) return;

    const [activeColumn, activeId] = active.id.split(":");
    const [overColumn, overId] = over.id.split(":");

    if (activeColumn === overColumn) {
      const oldIndex = activity[activeColumn as keyof UserActivityType].indexOf(activeId);
      const newIndex = activity[activeColumn as keyof UserActivityType].indexOf(overId);
      const newArray = arrayMove(activity[activeColumn as keyof UserActivityType], oldIndex, newIndex);
      const newActivity = { ...activity, [activeColumn]: newArray };
      setActivity(newActivity);
      localStorage.setItem("userActivity", JSON.stringify(newActivity));
    } else {
      const newSourceArray = activity[activeColumn as keyof UserActivityType].filter(id => id !== activeId);
      const newDestArray = [...activity[overColumn as keyof UserActivityType], activeId];
      const newActivity = {
        ...activity,
        [activeColumn]: newSourceArray,
        [overColumn]: newDestArray,
      };
      setActivity(newActivity);
      localStorage.setItem("userActivity", JSON.stringify(newActivity));
    }
  };

  const handleDragStart = (event: any) => {
    const [column, id] = event.active.id.split(":");
    const book = getBooksByIds(activity[column as keyof UserActivityType]).find(b => b.id === id);
    setActiveBook(book || null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-3 p-3">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
      >
        {columns.map(column => (
          <div
            key={column}
            className="flex-1 bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              {column === "currentlyReading" && "📖 Currently Reading"}
              {column === "wantToRead" && "✨ Want to Read"}
              {column === "finished" && "✅ Finished"}
            </h2>

            <SortableContext
              items={activity[column].map(id => `${column}:${id}`)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-4 min-h-[200px]">
                {getBooksByIds(activity[column]).map(book => (
                  <SortableBookCard key={`${column}:${book.id}`} book={book} column={column} />
                ))}
              </div>
            </SortableContext>
          </div>
        ))}

        <DragOverlay>
          {activeBook && (
            <div className="shadow-2xl scale-105 rounded-2xl">
              <BookCard {...activeBook} />
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

function SortableBookCard({ book, column }: { book: Book; column: string }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `${column}:${book.id}`,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    cursor: "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-xl shadow hover:shadow-lg transition-all duration-300"
    >
      <BookCard {...book} />
    </div>
  );
}   