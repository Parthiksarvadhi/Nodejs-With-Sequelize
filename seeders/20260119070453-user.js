'use strict';



/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const {user} = require('../models');
      await user.bulkCreate(
      [
        {
          name: 'alex',
          age: 11,
          gender: 'male'
        }
      ],
      { individualHooks: true }              // ✅ hooks enabled
    );
},

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
