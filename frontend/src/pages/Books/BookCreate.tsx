import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookApi, authorApi, type Author } from "../../api";

export default function BookCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", authorId: "" });
  const [authors, setAuthors] = useState<Author[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [loadingAuthors, setLoadingAuthors] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    authorApi.getAll(0, 100)
      .then((data) => {
        setAuthors(data.content);
      })
      .catch(() => {
        setError("Unable to load authors.");
      })
      .finally(() => {
        setLoadingAuthors(false);
      });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await bookApi.create({ title: form.title, authorId: Number(form.authorId) });
      navigate("/books");
    } catch {
      setError("Unable to create book. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Book</h2>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label htmlFor="authorId" className="block text-sm font-medium text-gray-700 mb-1">
              Author
            </label>
            <select
              id="authorId"
              value={form.authorId}
              onChange={(e) => setForm({ ...form, authorId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
              disabled={loadingAuthors}
            >
              <option value="">{loadingAuthors ? "Loading authors..." : "-- Select Author --"}</option>
              {(authors ?? []).map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/books")}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
