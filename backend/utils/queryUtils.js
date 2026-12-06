const escapeRegex = (value) => {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

const parsePagination = (rawPage, rawLimit, defaultLimit = 9, maxLimit = 50) => {
  const parsedPage = Number.parseInt(rawPage, 10);
  const parsedLimit = Number.parseInt(rawLimit, 10);

  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit >= 1
      ? Math.min(parsedLimit, maxLimit)
      : defaultLimit;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
};

module.exports = {
  escapeRegex,
  parsePagination,
};
