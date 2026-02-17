export async function fetchTasks() {
    try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        const response = await fetch(
            'https://jsonplaceholder.typicode.com/todos?_limit=5'
        );

        if (!response.ok) {
            throw new Error("Server error");
        }

        return await response.json();
    } catch (error) {
        throw error;
    }
}
