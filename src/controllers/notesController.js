export const getAllNotes = async (req, res, next) => {
  try {
    const { page, perPage, tag, search } = req.query;
    const skip = (page - 1) * perPage;

    const query = Note.find();

    if (tag) {
      query.where('tag').equals(tag);
    }

    if (search) {
      query.where({
        $or: [
          { title: { $regex: search, $options: 'i' } },
          { content: { $regex: search, $options: 'i' } },
        ],
      });
    }

    const totalNotes = await query.clone().countDocuments();

    const notes = await query.skip(skip).limit(perPage);

    const totalPages = Math.ceil(totalNotes / perPage);

    res.status(200).json({
      page: Number(page),
      perPage: Number(perPage),
      totalNotes,
      totalPages,
      notes,
    });
  } catch (error) {
    next(error);
  }
};