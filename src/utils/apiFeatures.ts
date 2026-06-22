export const buildQuery = (query: any) => {
  const filter: any = {};

  if (query.type && query.type !== "all") {
    filter.type = query.type;
  }

  if (query.category && query.category !== "all") {
    filter.category = query.category;
  }

  if (query.search) {
    filter.description = {
      $regex: query.search,
      $options: "i",
    };
  }

  return filter;
};

export const buildOptions = (query: any) => {
  const options: any = {};

  // sorting
  if (query.sortBy) {
    const order = query.order === "asc" ? 1 : -1;
    options.sort = { [query.sortBy]: order };
  }

  // pagination
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;

  options.skip = (page - 1) * limit;
  options.limit = limit;

  return options;
};