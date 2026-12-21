export const toJSONOptions = {
  transform: (_, r) => {
    r.id = r._id;
    delete r._id;
    delete r.user;
  },
};