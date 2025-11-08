import Category from "../../models/Category.js";

// Get a single category by ID
export const show = async (req, res, next) => {
  const id = req.params.id;
  const userId = req.session.userId;
  
  const category = await Category.query()
    .findById(id)
    .where('user_id', userId);

  if (!category) {
    return res.status(404).json({ message: "Category not found." });
  }

  return res.json(category);
};

// Get single category by slug
export const showBySlug = async (req, res, next) => {
  const slug = req.params.slug;
  const userId = req.session.userId;
  
  try {
    const category = await Category.query()
      .where('slug', slug)
      .where('user_id', userId)
      .first();
    
    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }

    return res.json(category);
  } catch (error) {
    console.error("Error fetching category by slug:", error);
    return res.status(500).json({ message: "Something went wrong." });
  }
};

//get all categories for user
export const index = async (req, res, next) => {
  try {
    const userId = req.session.userId;
    
    const categories = await Category.query().where('user_id', userId);
    return res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all categories" });
  }
};

// Create a new category
export const store = async (req, res, next) => {
  try {
    const { label, color } = req.body;
    const userId = req.session.userId;

    if (!label || !color) {
      return res.status(400).json({ message: "Invalid data provided." });
    }

    // maak slug van het label
    const slug = label
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    // kijken of slug al bestaat voor deze gebruiker
    const categoryExists = await Category.query()
      .where({ slug })
      .where('user_id', userId)
      .first();
      
    if (categoryExists) {
      return res
        .status(400)
        .json({ message: "Category with this name already exists." });
    }

    const category = await Category.query().insert({
      label,
      slug,
      color,
      user_id: userId
    });

    res.json({ message: "Category created successfully.", category });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

// Update a category
export const update = async (req, res, next) => {
  const { slug } = req.params;
  const { label, color } = req.body;
  const userId = req.session.userId;

  try {
    if (!label || !color || !slug) {
      return res.status(400).json({ message: "Invalid data provided." });
    }

    const category = await Category.query()
      .where({ slug })
      .where('user_id', userId)
      .first();
      
    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }

    // nieuwe slug op basis van nieuwe label
    const newSlug = label
      .toLowerCase()
      .replace(/[^\w\s-]/g, "") 
      .replace(/\s+/g, "-");

    // Update the category
    const updatedCategory = await Category.query().patchAndFetchById(
      category.id,
      { label, slug: newSlug, color }
    );

    res.json({
      message: "Category updated successfully.",
      category: updatedCategory,
    });
  } catch (e) {
    res.status(500).json({ message: "Something went wrong." });
  }
};

// Delete a category
export const destroy = async (req, res) => {
  try {
    const { slug } = req.params;
    const userId = req.session.userId;

    const category = await Category.query()
      .where({ slug })
      .where('user_id', userId)
      .first();

    if (!category) {
      return res.status(404).json({ message: "Category not found." });
    }

    await Category.query().deleteById(category.id);

    res.json({
      message: "Category and associated tasks deleted successfully.",
    });
  } catch (e) {
    console.error("Error deleting category:", e);
    res.status(500).json({ message: "Something went wrong." });
  }
};
