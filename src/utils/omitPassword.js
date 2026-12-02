const omitPassword = (record) => {
  const { password, ...recordWithoutPassword } = record;
  return recordWithoutPassword;
};

export default omitPassword;
