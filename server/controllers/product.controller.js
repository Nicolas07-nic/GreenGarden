import prisma from "../prismaClient.js";

// ================= GET ALL PRODUCTS =================

export const getProducts = async (req, res) => {
  try {
    const { categoryId, search, page = 1, limit = 10, sort } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const order = req.query.order === "asc" ? "asc" : "desc";

    const allowedSortFields = ["name", "price", "createdAt"];

    const total = await prisma.product.count({
      where: {
        ...(categoryId && { categoryId }),

        ...(search && {
          name: {
            contains: search,
          },
        }),
      },
    });

    const totalPages = Math.ceil(total / Number(limit));

    const products = await prisma.product.findMany({
      where: {
        ...(categoryId && { categoryId }),

        ...(search && {
          name: {
            contains: search,
          },
        }),
      },

      skip,
      take: Number(limit),

      orderBy:
        sort && allowedSortFields.includes(sort)
          ? {
              [sort]: order,
            }
          : {
              createdAt: "desc",
            },

      include: {
        category: true,
      },
    });

    return res.json({
      products,
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ================= CREATE PRODUCT =================

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, image, categoryId } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        message: "Product name is required",
      });
    }

    if (price === undefined || price === null || Number(price) <= 0) {
      return res.status(400).json({
        message: "Product price must be greater than 0",
      });
    }

    if (!categoryId) {
      return res.status(400).json({
        message: "Category ID is required",
      });
    }

    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        description,
        price,
        image,
        categoryId,
      },

      include: {
        category: true,
      },
    });

    return res.status(201).json(product);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ================= UPDATE PRODUCT =================

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, price, image, categoryId } = req.body;

    const existingProduct = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (name !== undefined && name.trim() === "") {
      return res.status(400).json({
        message: "Product name cannot be empty",
      });
    }

    if (price !== undefined && Number(price) <= 0) {
      return res.status(400).json({
        message: "Product price must be greater than 0",
      });
    }

    if (categoryId !== undefined) {
      const category = await prisma.category.findUnique({
        where: {
          id: categoryId,
        },
      });

      if (!category) {
        return res.status(404).json({
          message: "Category not found",
        });
      }
    }

    const updatedProduct = await prisma.product.update({
      where: {
        id,
      },

      data: {
        ...(name !== undefined && {
          name: name.trim(),
        }),

        ...(description !== undefined && {
          description,
        }),

        ...(price !== undefined && {
          price,
        }),

        ...(image !== undefined && {
          image,
        }),

        ...(categoryId !== undefined && {
          categoryId,
        }),
      },

      include: {
        category: true,
      },
    });

    return res.status(200).json(updatedProduct);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ================= DELETE PRODUCT =================

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const existingProduct = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    await prisma.product.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// ================= GET ONE PRODUCT =================

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: {
        id,
      },

      include: {
        category: true,
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
