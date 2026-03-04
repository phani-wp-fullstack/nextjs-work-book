export default async function Reviews({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <>
      <h1>Here is a {productId} with set of reviews</h1>
    </>
  );
}
