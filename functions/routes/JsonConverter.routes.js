const jsonconverter = require("../controllers/JsonConverter")
module.exports = converter => {
    converter.get('/converter', jsonconverter.convertjson5)

}