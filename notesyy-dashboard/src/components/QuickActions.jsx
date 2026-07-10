import { useNavigate } from "react-router-dom";
import QuickActionCard from "./QuickActionCard";
import { quickActions } from "../data/quickActions";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {quickActions.map((action) => (
          <QuickActionCard
            key={action.id}
            title={action.title}
            subtitle={action.subtitle}
            icon={action.icon}
            onClick={() =>
              action.path
                ? navigate(action.path)
                : console.log(`${action.title} coming soon`)
            }
          />
        ))}
      </div>
    </section>
  );
}
