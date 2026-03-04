// export default async function ProductDetails({
//   params,
// }: {
//   params: Promise<{ productId: number }>;
// }) {
//   const productId = (await params).productId;
//   return <h1>Details about Product {productId} </h1>;
// }

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: number }>;
}) {
  const productId = (await params).productId;
  return (
    <>
      <h1>Detsils About Product {productId}</h1>
    </>
  );
}
