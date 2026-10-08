import {
  Plus,
  ShoppingCart,
  Package,
  UserPlus,
} from "lucide-react";

function QuickActions() {
  const actions = [
    {
      title: "Add Product",
      icon: Plus,
      color: "bg-yellow-200",
    },
    {
      title: "New Sale",
      icon: ShoppingCart,
      color: "bg-blue-100",
    },
    {
      title: "Inventory",
      icon: Package,
      color: "bg-red-100",
    },
    {
      title: "Add Customer",
      icon: UserPlus,
      color: "bg-green-100",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100">

      <h2 className="text-xl font-bold mb-5">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-4">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className={`${action.color} rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:scale-105 transition`}
            >
              <Icon size={24} />

              <span className="text-sm font-semibold text-center">
                {action.title}
              </span>
            </button>
          );
        })}

      </div>

    </div>
  );
}

export default QuickActions;