import { useEffect, useState } from "react";
import PageBanner from "../PageBanner.jsx";
import SiteFooter from "../SiteFooter.jsx";
import CategoryButtons from "./CategoryButtons.jsx";
import SearchBar from "./SearchBar.jsx";
import GroceryListButton from "./GroceryListButton.jsx";
import RecallCard from "./RecallCard.jsx";
import Pagination from "./Pagination.jsx";
import { CATEGORIES } from "./categories.js";
import "./RecallsPage.css";

const PAGE_SIZE = 8;

function RecallsPage() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [archived, setArchived] = useState(false);
  const [page, setPage] = useState(1);
  const [recalls, setRecalls] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams({ page, pageSize: PAGE_SIZE });
    params.set("archived", archived);
    if (category) params.set("category", category);
    if (search) params.set("search", search);

    let ignore = false;
    setLoading(true);
    setError("");

    fetch(`/api/recalls?${params}`)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        if (!ignore) {
          setRecalls(data.recalls);
          setTotalPages(data.totalPages);
          setTotal(data.total);
        }
      })
      .catch(() => {
        if (!ignore) setError("Couldn't load recalls. Try again.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [category, search, page, archived]);

  function handleCategory(nextCategory) {
    setCategory(nextCategory);
    setPage(1);
  }

  function handleSearch(nextSearch) {
    setSearch(nextSearch);
    setPage(1);
  }

  function handleArchived(nextArchived) {
    setArchived(nextArchived);
    setPage(1);
  }

  return (
    <>
      <main>
        <PageBanner
          title="FOOD RECALLS"
          image="/grocery.jpg"
          position="center 60%"
        />

        <div className="recalls-content">
          <div className="recalls-view" role="group" aria-label="Recall status">
            <button
              type="button"
              className="recalls-view__button"
              aria-pressed={!archived}
              onClick={() => handleArchived(false)}
            >
              Active recalls
            </button>
            <button
              type="button"
              className="recalls-view__button"
              aria-pressed={archived}
              onClick={() => handleArchived(true)}
            >
              Archived
            </button>
          </div>

          <CategoryButtons
            categories={CATEGORIES}
            selected={category}
            onSelect={handleCategory}
          />

          {category && (
            <button
              type="button"
              className="recalls-back"
              onClick={() => {
                handleCategory("");
                document.getElementById("recall-search")?.focus();
              }}
            >
              <span aria-hidden="true">←</span> Back to all recalls
            </button>
          )}

          <div className="recalls-toolbar">
            <SearchBar onSearch={handleSearch} />
            <GroceryListButton />
          </div>

          {error && <p className="recalls-message">{error}</p>}
          {!error && loading && (
            <p className="recalls-message">Loading recalls . . .</p>
          )}
          {!error && !loading && recalls.length === 0 && (
            <p className="recalls-message">
              {category
                ? `No ${category} recalls match your search. Go back to all recalls to search every category.`
                : "No recalls match your search."}
            </p>
          )}

          {!error && !loading && recalls.length > 0 && (
            <>
              <div className="recalls-grid">
                {recalls.map((recall) => (
                  <RecallCard key={recall._id} recall={recall} />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
              <p className="recalls-count">
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, total)} of{" "}
                {total.toLocaleString("en-US")}{" "}
                {archived ? "archived recalls" : "active recalls"}
              </p>
            </>
          )}
        </div>
      </main>

      <SiteFooter showFdaLink />
    </>
  );
}

RecallsPage.propTypes = {};

export default RecallsPage;
