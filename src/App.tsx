// src/App.tsx
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center text-gray-800">
          MoodStream
        </h1>

        <PostForm />
        <PostList />
      </div>
    </div>
  );
}

export default App;
