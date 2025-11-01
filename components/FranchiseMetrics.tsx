"use client";

export default function FranchiseMetrics() {
  const metrics = [
    {
      title: "Total Revenue",
      value: "$294,502",
      change: "+12.9% vs last month",
      positive: true,
      iconBg: "bg-green-500",
      icon: "$",
    },
    {
      title: "Reports Generated",
      value: "1,420",
      change: "+8.2% vs last month",
      positive: true,
      iconBg: "bg-blue-500",
      icon: "📄",
    },
    {
      title: "Active Users",
      value: "3,847",
      change: "-2.4% vs last month",
      positive: false,
      iconBg: "bg-purple-500",
      icon: "👥",
    },
    {
      title: "Performance Score",
      value: "94.8%",
      change: "+5.1% vs last month",
      positive: true,
      iconBg: "bg-orange-500",
      icon: "⭐",
    },
  ];

  return (
    <section className="mx-auto w-full max-w-[1872px] px-6 py-24">
      <div className="flex flex-col items-center gap-12">
        <h2 className="text-center font-poppins text-[84px] font-medium leading-normal text-black">
          Our Trusted Data Sources
        </h2>

        {/* Dashboard Container */}
        <div className="w-full rounded-2xl border border-[#e5e7eb] bg-white p-8">
          {/* Dashboard Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h3 className="font-roboto text-xl font-medium text-black">
                Franchise Performance Metrics
              </h3>
              <p className="font-roboto text-sm text-gray-600">
                Track your franchise performance and key metrics in real-time
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 font-roboto text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                <span>🔄</span>
                Refresh
              </button>
              <button className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 font-roboto text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
                <span>📥</span>
                Export
              </button>
              <button className="rounded-lg bg-blue-600 px-4 py-2 font-roboto text-sm font-medium text-white transition-colors hover:bg-blue-700">
                📊 Live View
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="rounded-xl border border-gray-200 bg-gray-50 p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-roboto text-sm font-medium text-gray-600">
                    {metric.title}
                  </span>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${metric.iconBg} text-xl text-white`}
                  >
                    {metric.icon}
                  </div>
                </div>
                <div className="mb-2 font-roboto text-3xl font-bold text-black">
                  {metric.value}
                </div>
                <div
                  className={`flex items-center gap-1 font-roboto text-sm ${
                    metric.positive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <span>{metric.positive ? "↗" : "↘"}</span>
                  <span>{metric.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Sales Performance Chart */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h4 className="mb-4 font-roboto text-base font-medium text-black">
                Sales Performance
              </h4>
              <p className="mb-6 font-roboto text-sm text-gray-600">
                Monthly sales vs target comparison
              </p>
              <div className="flex h-64 items-center justify-center rounded-lg bg-white">
                <p className="font-roboto text-sm text-gray-400">
                  📈 Chart visualization area
                </p>
              </div>
            </div>

            {/* Active Reports Chart */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h4 className="mb-4 font-roboto text-base font-medium text-black">
                Active Reports
              </h4>
              <p className="mb-6 font-roboto text-sm text-gray-600">
                Report generation and completion status
              </p>
              <div className="flex h-64 items-center justify-center rounded-lg bg-white">
                <p className="font-roboto text-sm text-gray-400">
                  📊 Chart visualization area
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
