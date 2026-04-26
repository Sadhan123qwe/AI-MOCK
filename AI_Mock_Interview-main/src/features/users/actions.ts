export async function syncUser(data: { id: string; name: string; email: string; imageUrl?: string }) {
  await db.insert(UserTable).values({
    id: data.id,
    name: data.name,
    email: data.email,
    imageUrl: data.imageUrl,

    plan: "pro", 
    credits: 100, 
  }).onConflictDoUpdate({
    target: UserTable.id,
    set: {
      name: data.name,
      email: data.email,
      imageUrl: data.imageUrl,
    }
  })
  
  revalidateTag(getUserIdTag(data.id))
}