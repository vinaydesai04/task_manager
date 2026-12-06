export const formatDate = (date) => {
  if (!date) return "";
  const options = { year: "numeric", month: "2-digit", day: "2-digit" };
  return new Date(date).toLocaleDateString(undefined, options);
};

export const formatDateForInput = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const getStatus = (deadline, status) => {
  const now = new Date();
  const deadlineDate = new Date(deadline);

  if (status === "DONE") {
    return now < deadlineDate ? "Achieved" : "In Progress";
  }
  return now > deadlineDate ? "Failed" : "In Progress";
};