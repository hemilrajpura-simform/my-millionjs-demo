import { For } from "million/react";

export type ActivityEvent = {
  id: number;
  message: string;
};

type ActivityFeedProps = {
  events: ActivityEvent[];
};

const ActivityFeed = ({ events }: ActivityFeedProps) => {
  return (
    <aside className="card feed-card">
      <div className="matrix-head">
        <p className="label">Activity Feed</p>
        <p className="matrix-meta">System Events</p>
      </div>
      <div className="feed-scroll">
        <For each={events}>
          {(eventItem) => (
            <p key={eventItem.id} className="feed-line">
              {eventItem.message}
            </p>
          )}
          {/* {events.map((eventItem) => (
            <p key={eventItem.id} className="feed-line">
              {eventItem.message}
            </p>
          ))} */}
        </For>
      </div>
    </aside>
  );
};

export default ActivityFeed;
