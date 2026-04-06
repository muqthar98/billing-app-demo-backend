exports.applyQuery = (data, query) => {
  let result = [...data];

  if (query.search) {
    const search = query.search.toLowerCase();
    result = result.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(search)
      )
    );
  }

  Object.keys(query).forEach((key) => {
    if (!["page", "limit", "sort", "search"].includes(key)) {
      result = result.filter(
        (item) => String(item[key]) === String(query[key])
      );
    }
  });

  if (query.sort) {
    const [field, order] = query.sort.split(":");
    result.sort((a, b) =>
      order === "desc"
        ? a[field] < b[field] ? 1 : -1
        : a[field] > b[field] ? 1 : -1
    );
  }

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 5;

  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + limit);

  return {
    data: paginated,
    pagination: {
      total: result.length,
      page,
      limit,
      totalPages: Math.ceil(result.length / limit),
    },
  };
};