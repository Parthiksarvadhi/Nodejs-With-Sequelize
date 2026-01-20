'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('posts', [
      {
        title: 'First Post',          
        content: 'This is the content of the first post',
        id: 7
      },
      {
        title: 'Second Post',          
        content: 'This is the content of the second post',
        id: 8
      },
      {
        title: 'Third Post',
        content: 'This is the content of the third post',
        id: 9
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('posts', null, {});
  }
};
