import { IconListItem } from "@/components/dashboard/hr/shared/icon-list-item"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { documentCategories } from "@/components/dashboard/hr/document-management/mock-data"

export function DocumentCategoriesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Document Categories</CardTitle>
        <CardDescription>Organize documents by category</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {documentCategories.map((category) => (
            <IconListItem
              key={category.name}
              icon={category.icon}
              circleClassName={category.circleClassName}
              iconClassName={category.iconClassName}
              title={category.name}
              subtitle={`${category.count} documents`}
              action={
                <Button variant="ghost" size="sm">
                  View
                </Button>
              }
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
