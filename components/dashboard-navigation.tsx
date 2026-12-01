"use client"

import { dashboardNavigation } from "@/imports/navigation"
import { NavigationButton } from "@/components/navigation-button"

export function DashboardNavigation() {
  return (
    <section className="mt-8 space-y-8">

      {dashboardNavigation.map((group) => (
        <div key={group.id}>

          <h2 className="mb-4 text-lg font-bold text-white">
            {group.label}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {group.items.map((item) => (
              <NavigationButton
                key={item.id}
                item={item}
              />
            ))}

          </div>

        </div>
      ))}

    </section>
  )
}