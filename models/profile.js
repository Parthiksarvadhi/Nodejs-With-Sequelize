'use strict';
module.exports = (sequelize, DataTypes) => {
  const Profile = sequelize.define('profile', {
    bio: DataTypes.STRING,
    userId: DataTypes.INTEGER
  });

  Profile.associate = (models) => {
    Profile.belongsTo(models.user, { foreignKey: 'userId' });
  };

  return Profile;
};
