import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { eventBus } from "../lib/eventBus";
export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);
  useEffect(() => {
    const unsubscribe = eventBus.subscribe("activity", (message) => {
      setActivities((currentActivities) => [
        {
          id: `${Date.now()}-${Math.random()}`,
          message,
        },
        ...currentActivities,
      ].slice(0, 5));
    });
    return unsubscribe;
  }, []);
  return (
    <section className="mt-8">
      <Card>
        <CardHeader>
          <CardTitle>Atividade recente</CardTitle>
        </CardHeader>
        <CardContent>
          {activities.length === 0 ? (
            <p>Nenhuma atividade registrada ainda.</p>
          ) : (
            <ul className="space-y-2">
              {activities.map((activity) => (
                <li key={activity.id}>
                  {activity.message}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </section>
  );
}