use("studentdb");

// create collection (agar pehle se nahi bani ho)
// db.createCollection("student-new");

// NOTE: Collection ke naam mein hyphen (-) hone ki wajah se
// db.getCollection("student-new") ya db["student-new"] use kiya jata hai.

// create operation
db.getCollection("student-new").insertMany([
    {rollno:1,name:"ayush",marks:90,course:"Computer Science",sem:3},
    {rollno:2,name:"rahul",marks:80,course:"Computer Science",sem:3},
    {rollno:3,name:"rohit",marks:70,course:"Computer Science",sem:3},
    {rollno:4,name:"sachin",marks:60,course:"Computer Science",sem:3},
    {rollno:5,name:"virat",marks:50,course:"Computer Science",sem:3},
    {rollno:6,name:"mittal",marks:100,course:"Computer Science",sem:3}
]);

//read operation
// db.getCollection("student-new").find()
// db.getCollection("student-new").find({marks:{$gt:70}})
// db.getCollection("student-new").find({marks:{$gt:70}},{_id:0,rollno:1,name:1})
// db.getCollection("student-new").find({marks:{$gt:70}},{_id:0,rollno:1,name:1}).sort({marks:-1})

//update operation
// db.getCollection("student-new").updateOne({rollno:1},{$set:{marks:95}})
// db.getCollection("student-new").updateMany({marks:{$lt:70}},{$set:{marks:70}})

//delete operation
// db.getCollection("student-new").deleteOne({rollno:5})
// db.getCollection("student-new").deleteMany({marks:{$lt:70}})

// db.getCollection("student-new").find().sort({marks:-1}).limit(3)
// db.getCollection("student-new").find({$or:[{sem:3},{course:"Computer Science"}]}).sort({marks:-1}).skip(1).limit(2)

db.getCollection("student-new").aggregate([
   {$match: {course: "Computer Science"}},
   {$group: {_id: "$course", total: {$sum: "$marks"}}}
])