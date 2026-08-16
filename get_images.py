from duckduckgo_search import DDGS

try:
    with DDGS() as ddgs:
        results = list(ddgs.images("Anusha J Couture Indore dress", max_results=10))
        for i, r in enumerate(results):
            print(f"Image {i+1}: {r['image']}")
except Exception as e:
    print(f"Error: {e}")
