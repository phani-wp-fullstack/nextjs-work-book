export default async function ReviewId({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  return (
    <>
      <h1>
        Here is a {productId} with {reviewId} review(s)
      </h1>
    </>
  );
}
