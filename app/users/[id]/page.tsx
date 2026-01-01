



export default async function UserPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <div className="text-center mt-20">
            <h1 className="text-2xl font-bold">User Profile</h1>
            <p className="mt-4 text-lg">User ID: {id}</p>
        </div>
    );
}

