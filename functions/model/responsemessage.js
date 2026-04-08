
exports.responseMessage = async (response, responsestatus, message, data) => {
    response.status(responsestatus).send(data === null ? { status: responsestatus, message: message } : { status: responsestatus, message: message, data: data })
}