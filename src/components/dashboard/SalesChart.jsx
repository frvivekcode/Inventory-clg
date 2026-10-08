import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function SalesChart({ sales }) {
  // -----------------------------
  // Create last 7 days
  // -----------------------------

  const chartData = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();

    date.setDate(
      date.getDate() - i
    );

    const dateString =
      date.toISOString().split("T")[0];

    const daySales = sales
      .filter(
        (sale) =>
          sale.date === dateString
      )
      .reduce(
        (total, sale) =>
          total +
          Number(
            sale.total ||
              sale.amount ||
              0
          ),
        0
      );

    chartData.push({
      date: date.toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
        }
      ),
      sales: daySales,
    });
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">

      {/* Header */}
      <div className="mb-6">

       <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Sales Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Sales for the last 7 days
        </p>

      </div>

      {/* Chart */}
      <div className="h-72">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip
              formatter={(value) =>
                `₹${Number(
                  value
                ).toLocaleString("en-IN")}`
              }
            />

            <Line
              type="monotone"
              dataKey="sales"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default SalesChart;