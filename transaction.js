const { sequelize, user, post } = require("./models");

(async () => {
  const t = await sequelize.transaction();

  try {
    // with row query
     const [results] = await sequelize.query(`SELECT * FROM "users";`,{transaction:t});
    console.log(results);
    // const u = await user.create(
    //   { name: "Aman", age: 22, gender: "male" },
    //   { transaction: t }
    // );
  const [results1] = await sequelize.query(`SELECT * FROM "posts";`,{transaction:t});
    console.log(results1);
    // await post.create(
    //   { id:10,title: "Transaction post", content: "Hello", },
    //   { transaction: t }
    // );

    await t.commit();
    console.log("✅ Transaction committed successfully");
  } catch (err) {
    await t.rollback();
    console.log("❌ Transaction rolled back:", err.message);
  } finally {
    await sequelize.close();
  }
})();
// const { sequelize } = require("./models");

// (async () => {
//   try {
   
//   } catch (err) {
//     console.error("❌ Raw query error:", err.message);
//   } finally {
//     await sequelize.close();
//   }
// })();