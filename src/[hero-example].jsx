export default function ({ request }) {
  const { q = "pizza" } = request.query;
  return (
    <html lang="en">
      <body>
        <h1>What's for dinner?</h1>
        <form>
          <input type="search" name="q" value={q} />
        </form>
        <Recipes q={q} />
      </body>
    </html>
  );
}

async function Recipes({ q }) {
  const url = "https://dummyjson.com/recipes/search?q=";
  const res = await fetch(url + encodeURIComponent(q));
  const { recipes } = await res.json();
  // prettier-ignore
  return <ul>{recipes.map((r) => <li>{r.name}</li>)}</ul>;
}
