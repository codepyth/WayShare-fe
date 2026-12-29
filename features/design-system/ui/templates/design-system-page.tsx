import type { ReactNode } from "react";
import { PageContainer } from "@/components/shell/page-container";
import { Badge } from "@/components/ui/atoms/badge";
import { ButtonLink } from "@/components/ui/atoms/button-link";
import { Plate } from "@/components/ui/atoms/plate";
import { SelectField } from "@/components/ui/atoms/select-field";
import { TextArea } from "@/components/ui/atoms/text-area";
import { DataTable, type DataTableColumn } from "@/components/ui/molecules/data-table";
import { EmptyState } from "@/components/ui/molecules/empty-state";
import { FormField } from "@/components/ui/molecules/form-field";
import { MoneyInput } from "@/components/ui/molecules/money-input";
import { PageHeader } from "@/components/ui/molecules/page-header";
import { Panel } from "@/components/ui/molecules/panel";
import { RouteDisplay } from "@/components/ui/molecules/route-display";
import { StepsList } from "@/components/ui/molecules/steps-list";
import { SubNav } from "@/components/ui/molecules/sub-nav";
import { formatDay, formatTime } from "@/lib/datetime";
import { formatPence } from "@/lib/money";

/*
 * Development-only gallery of the shared components, with sample data from the
 * phase 1 prototype. Nothing here calls the API.
 */

interface SampleTrip {
  ref: string;
  from: string;
  to: string;
  departsAt: string;
  miles: number;
  farePence: number;
}

const sampleTrips: SampleTrip[] = [
  {
    ref: "WS-7K2M9QXA",
    from: "London",
    to: "Manchester",
    departsAt: "2027-09-12T07:30:00Z",
    miles: 199,
    farePence: 1400,
  },
  {
    ref: "WS-P4R8T2NB",
    from: "Manchester",
    to: "London",
    departsAt: "2027-09-14T16:00:00Z",
    miles: 199,
    farePence: 1250,
  },
];

const columns: DataTableColumn<SampleTrip>[] = [
  { key: "ref", header: "Reference", numeric: true, cell: (trip) => trip.ref },
  {
    key: "route",
    header: "Route",
    cell: (trip) => (
      <span className="font-semibold">
        {trip.from} <span className="font-normal text-faint">to</span> {trip.to}
      </span>
    ),
  },
  {
    key: "when",
    header: "Date",
    numeric: true,
    cell: (trip) => (
      <>
        {formatDay(trip.departsAt)}
        <div className="text-[12.5px] text-muted">{formatTime(trip.departsAt)}</div>
      </>
    ),
  },
  {
    key: "miles",
    header: "Distance",
    numeric: true,
    cell: (trip) => `${String(trip.miles)} mi`,
  },
  {
    key: "fare",
    header: "Cost share",
    numeric: true,
    align: "right",
    cell: (trip) => formatPence(trip.farePence),
  },
  { key: "status", header: "Status", cell: () => <Badge tone="info">Available</Badge> },
];

const seatOptions = [1, 2, 3, 4].map((seats) => ({
  value: String(seats),
  label: seats === 1 ? "1 seat" : `${String(seats)} seats`,
}));

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Panel title={title}>
      <div className="flex flex-col gap-5">{children}</div>
    </Panel>
  );
}

export function DesignSystemPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Design system"
        lede="Shared components from the phase 1 prototype, with sample data. Development only: check each in light and dark mode."
      />

      <SubNav
        label="Design system"
        items={[
          { href: "/design-system", label: "Components" },
          { href: "/", label: "Home" },
        ]}
      />

      <Section title="Badge">
        <div className="flex flex-wrap gap-2.5">
          <Badge tone="hold">Requested</Badge>
          <Badge tone="info">Accepted</Badge>
          <Badge tone="hold">Awaiting confirmation</Badge>
          <Badge tone="go">Completed</Badge>
          <Badge tone="stop">Cancelled</Badge>
          <Badge tone="grey">Declined</Badge>
        </div>
      </Section>

      <Section title="Number plate">
        <p className="text-sm">
          Registration <Plate>LM19 XKR</Plate>
        </p>
      </Section>

      <Section title="Form fields">
        <div className="grid gap-[15px] sm:grid-cols-2">
          <FormField label="Seats offered" htmlFor="demo-seats">
            <SelectField id="demo-seats" options={seatOptions} defaultValue="3" />
          </FormField>
          <FormField
            label="Cost share per seat"
            htmlFor="demo-fare"
            hint="The most you can ask is shown as you type."
          >
            <MoneyInput
              id="demo-fare"
              defaultValue="14.00"
              aria-describedby="demo-fare-hint"
            />
          </FormField>
          <FormField label="Boot size" htmlFor="demo-boot">
            <SelectField
              id="demo-boot"
              placeholder="Choose a size"
              defaultValue=""
              options={[
                { value: "small", label: "Small" },
                { value: "medium", label: "Medium" },
                { value: "large", label: "Large" },
              ]}
            />
          </FormField>
          <FormField
            label="Cost share per seat"
            htmlFor="demo-fare-error"
            error="That is more than the cost-share limit for this trip."
          >
            <MoneyInput
              id="demo-fare-error"
              defaultValue="30.00"
              aria-invalid
              aria-describedby="demo-fare-error-error"
            />
          </FormField>
        </div>
        <FormField label="Message to the driver (optional)" htmlFor="demo-message">
          <TextArea
            id="demo-message"
            placeholder="Say hello and confirm you can meet at the pickup point."
          />
        </FormField>
      </Section>

      <Section title="Route">
        <div className="grid gap-8 sm:grid-cols-2">
          <RouteDisplay
            from={{
              city: "London",
              point: "Victoria Coach Station",
              detail: `Departs ${formatTime("2027-09-12T07:30:00Z")} · ${formatDay("2027-09-12T07:30:00Z")}`,
            }}
            to={{
              city: "Manchester",
              point: "Piccadilly Station",
              detail: "Arrives approx 12:00",
            }}
          />
          <RouteDisplay
            compact
            from={{ city: "Manchester", point: "Piccadilly Station" }}
            to={{ city: "London", point: "Victoria Coach Station" }}
          />
        </div>
      </Section>

      <Section title="Steps">
        <StepsList
          current={2}
          steps={[
            "Request a seat",
            "Driver accepts and shares contact details",
            `Travel, and pay ${formatPence(1400)} in cash`,
            "Both of you confirm it happened",
          ]}
        />
      </Section>

      <Panel title="Data table" flush>
        <DataTable
          caption="Sample trips"
          columns={columns}
          rows={sampleTrips}
          rowKey={(trip) => trip.ref}
          empty={null}
        />
      </Panel>

      <Panel title="Data table, loading" flush>
        <DataTable
          caption="Sample trips"
          columns={columns}
          rows={undefined}
          rowKey={(trip) => trip.ref}
          isLoading
          empty={null}
        />
      </Panel>

      <Panel title="Empty state" flush>
        <DataTable
          caption="Your bookings"
          columns={columns}
          rows={[]}
          rowKey={(trip) => trip.ref}
          empty={
            <EmptyState
              headingLevel={3}
              title="No bookings yet"
              description="When you request a seat it will appear here."
              action={<ButtonLink href="/design-system">Find a trip</ButtonLink>}
            />
          }
        />
      </Panel>
    </PageContainer>
  );
}
