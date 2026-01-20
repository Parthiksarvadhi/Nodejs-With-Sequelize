const { user } = require("./models");

(async () => {
  try {
    // ✅ This should FAIL (age < 18)
    await user.create({
      name: "Test Underage",
      age: 16,
      gender: "male",
    });
    console.log("❌ Underage user created (hook not working)");
  } catch (err) {
    console.log("✅ Hook working:", err.message);
  }

  try {
    // ✅ This should PASS (age >= 18)
    const created = await user.create({
      name: "Test Adult",
      age: 22,
      gender: "female",
    });
    console.log("✅ Adult user created:", created.toJSON());
  } catch (err) {
    console.log("❌ Adult user failed:", err.message);
  }

  process.exit();
})();
