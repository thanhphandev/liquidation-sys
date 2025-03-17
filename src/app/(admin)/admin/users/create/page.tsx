
export default async function Page({ searchParams }: {
  searchParams: Promise<{ role: string }>
}) {
  const { role } = (await searchParams);
  return (
    <div>
      {role}
    </div>
  )
}


