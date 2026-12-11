import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

type Room = { id: string; img: string; kicker: string; title: string; body: string; points: string[] };

export function RoomTour({ rooms }: { rooms: Room[] }) {
  const [selected, setSelected] = useState(0);
  const room = rooms[selected];
  if (!room) return null;
  const move = (direction: number) => setSelected((value) => (value + direction + rooms.length) % rooms.length);
  return (
    <section id="rooms" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase text-accent">Room-by-room tour</p>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Step <span className="italic text-accent">inside.</span></h2>
          </div>
          <Button asChild variant="outline" className="h-12 rounded-none"><a href="#gallery">View photo gallery</a></Button>
        </div>
        <div role="tablist" aria-label="Rooms" className="mt-8 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:thin]">
          {rooms.map((item, index) => (
            <Button key={item.id} id={`room-tab-${item.id}`} role="tab" aria-selected={selected === index} aria-controls="room-panel" tabIndex={selected === index ? 0 : -1} variant="outline"
              onClick={() => setSelected(index)}
              onKeyDown={(event) => {
                const next = event.key === "ArrowRight" ? (index + 1) % rooms.length : event.key === "ArrowLeft" ? (index - 1 + rooms.length) % rooms.length : event.key === "Home" ? 0 : event.key === "End" ? rooms.length - 1 : null;
                if (next === null) return;
                event.preventDefault();
                setSelected(next);
                const nextRoom = rooms[next];
                if (nextRoom) document.getElementById(`room-tab-${nextRoom.id}`)?.focus();
              }}
              className={`h-12 shrink-0 rounded-none px-5 ${selected === index ? "border-ink bg-ink text-ink-foreground hover:bg-ink/90 hover:text-ink-foreground" : "bg-transparent"}`}>
              {item.kicker.replace(/^The /, "")}
            </Button>
          ))}
        </div>
        <article id="room-panel" role="tabpanel" aria-labelledby={`room-tab-${room.id}`} className="mt-4 grid md:grid-cols-[1.3fr_1fr]">
          <div className="relative min-w-0 overflow-hidden">
            <img src={room.img} alt={`${room.kicker} at The Del Vista Vegas`} className="aspect-[4/3] h-full w-full object-cover" />
            <div className="absolute bottom-4 right-4 flex items-center gap-4 bg-ink/95 p-2 text-ink-foreground">
              <Button variant="ghost" size="icon" aria-label="Previous room" onClick={() => move(-1)} className="h-11 w-11 rounded-none border border-ink-foreground/40"><ArrowLeft /></Button>
              <span className="min-w-16 text-center text-sm tabular-nums">{String(selected + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}</span>
              <Button variant="ghost" size="icon" aria-label="Next room" onClick={() => move(1)} className="h-11 w-11 rounded-none bg-accent text-accent-foreground hover:bg-accent/90"><ArrowRight /></Button>
            </div>
          </div>
          <div className="bg-secondary p-6 md:p-10">
            <p className="text-sm font-medium uppercase text-accent">{room.kicker}</p>
            <h3 className="mt-5 font-display text-4xl md:text-5xl">{room.title}</h3>
            <p className="mt-6 leading-relaxed text-muted-foreground">{room.body}</p>
            <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm">{room.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>
      </div>
    </section>
  );
}