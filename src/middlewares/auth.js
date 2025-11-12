const adminAuth = (req, res, next) => {
  const token = "xyz";
  const isAdminauthorized = token === "xyz";
  console.log("admin auth is getting check :::");

  if (!isAdminauthorized) {
    res.status(401).send("unauthorized request");
    console.log("unauthorized person");
  } else {
    console.log("is checked ✅✅");

    next();
  }
};

const userAuth = (req, res, next) => {
  const token = "xyz";
  const isAdminauthorized = token === "xyz";
  console.log("admin auth is getting check :::");

  if (!isAdminauthorized) {
    res.status(401).send("unauthorized request");
    console.log("unauthorized person");
  } else {
    console.log("is checked ✅✅");

    next();
  }
};

module.exports = {
  adminAuth,
};
