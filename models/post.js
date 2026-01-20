'use strict';
module.exports = (sequelize, DataTypes) => {
    const post=sequelize.define('post', {
        title: DataTypes.STRING,
        content: DataTypes.TEXT,
        userId:DataTypes.INTEGER
},  {timestamps:false});
post.associate=(models)=>{
    post.belongsTo(models.user,{foreignKey:'userId'});
};
return post;
}