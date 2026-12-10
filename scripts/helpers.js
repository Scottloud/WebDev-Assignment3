// sends the results back, or a not found message if there aren't any
function sendResults(res, results, message) {
  if (results.length > 0) {
    res.json(results);
  } else {
    res.status(404).json({ message: message });
  }
}
 
module.exports = { sendResults };
 