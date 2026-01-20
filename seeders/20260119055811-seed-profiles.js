'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
   await queryInterface.bulkInsert('profiles', [
      {
        bio: 'Hello, I am Harshil',          
        userId: 7
      },
      {
        bio: 'Hello, I am Parthik',          
        userId: 8
      },
      {
        bio: 'Hello, I am Preet',          
        userId: 9
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
   await queryInterface.bulkDelete('profiles', null, {});
  }
};
