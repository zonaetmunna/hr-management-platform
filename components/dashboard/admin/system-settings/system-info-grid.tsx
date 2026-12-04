const systemInfo = [
  { label: "System Version", value: "v2.5.3", className: "text-muted-foreground" },
  { label: "Last Updated", value: "April 10, 2023", className: "text-muted-foreground" },
  { label: "Database Status", value: "Connected", className: "text-green-500" },
  { label: "Storage Usage", value: "78% (780GB / 1TB)", className: "text-muted-foreground" },
  { label: "Server Status", value: "Online", className: "text-green-500" },
  { label: "Active Users", value: "142", className: "text-muted-foreground" },
]

export function SystemInfoGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {systemInfo.map((item) => (
        <div key={item.label}>
          <h3 className="text-sm font-medium">{item.label}</h3>
          <p className={`text-sm ${item.className}`}>{item.value}</p>
        </div>
      ))}
    </div>
  )
}
