import CustomerDetailPage from "./CustomerDetailPage";

const customerData = [
  { slug: "time-project" },
  { slug: "optimus-autonomous" },
  { slug: "volodymyr-zubko" },
  { slug: "coheze-moderation" },
  { slug: "flexport-forms-processing" },
];

export async function generateStaticParams() {
  return customerData.map((c) => ({ slug: c.slug }));
}

export default function Page({ params }: { params: { slug: string } }) {
  return <CustomerDetailPage params={params} />;
}
