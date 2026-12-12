var express = require("Express");
var app = express();
var port = process.env.PORT || 8080;
app.use(express.static("frontendd"));
app.listen(port,function(){
    console.log("server is running on port : http://localhost:" + port);
});
