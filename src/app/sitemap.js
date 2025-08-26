export default async function sitemap() {
  // stsrt static pages site map
  let baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  let apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const staticPages = [
    { url: "", changeFrequency: "monthly", priority: 1 },
    { url: "/cart", changeFrequency: "monthly", priority: 0.6 },
    { url: "/wishes", changeFrequency: "monthly", priority: 0.6 },
    { url: "/login", changeFrequency: "yearly", priority: 0.5 },
    { url: "/register", changeFrequency: "yearly", priority: 0.5 },
    { url: "/forgot-password", changeFrequency: "yearly", priority: 0.5 },
    { url: "/dashboard/user-info", changeFrequency: "monthly", priority: 0.5 },
    {
      url: "/dashboard/friends-info",
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "/dashboard/loyalty-points",
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: "/dashboard/track-orders",
      changeFrequency: "monthly",
      priority: 0.5,
    },
    { url: "/dashboard/all-orders", changeFrequency: "monthly", priority: 0.5 },
    { url: "/services/contact-us", changeFrequency: "yearly", priority: 0.5 },
    {
      url: "/services/shipping-info",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "/services/returns-and-refunds",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: "/services/faq", changeFrequency: "yearly", priority: 0.5 },
    {
      url: "/terms-policies/terms-conditions-site",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "/terms-policies/terms-conditions-sale",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "/terms-policies/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "/terms-policies/cookie-policy",
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
  let staticPagesData = staticPages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
  // End static pages site map
  // Start dynamic pages site map
  //1-categories data
  let categoryAndSubcategoryResponse = await fetch(`${apiUrl}/categories`);
  let categoryAndSubcategoryResult =
    await categoryAndSubcategoryResponse.json();
  let categories = await categoryAndSubcategoryResult.data.categories;
  let subCategoriesData = [];
  let categoriesData = categories.map((category) => {
    // get subcategories data
    if (category?.subcategories?.length > 0) {
         subCategoriesData = categories.flatMap(category => 
            category?.subcategories?.map(subcategory => ({
              url: `${baseUrl}/products/${category.slug}/${subcategory.slug}`,
              lastModified: new Date(),
              changeFrequency: "weekly",
              priority: 1,
            })) || []
          );
    }
    // get categories data
    return {
      url: `${baseUrl}/products/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    };
  });

  // 3-products Data
  let productsResponse = await fetch(`${apiUrl}/products`);
  let productsResult = await productsResponse.json();
  let products = await productsResult?.data?.products;
  let productsData = products.map((product) => ({
    url: `${baseUrl}/product-details/${product.Barcode}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  }));
  return [
    ...staticPagesData,
    ...productsData,
    ...categoriesData,
    ...subCategoriesData,
  ];
}
