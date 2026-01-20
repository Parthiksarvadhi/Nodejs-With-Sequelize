'use strict';

module.exports=(sequelize,DataTypes)=>{
    const user=sequelize.define('user',{
        name:DataTypes.STRING,
        age:DataTypes.INTEGER,
        gender:DataTypes.STRING
},

{
    timestamps: false,
        hooks:
    {
        beforeCreate:(user,options)=>{
            if (user.age<18){
                throw new Error("User must be at least 18 years old.");
            }
    }
}}
);
user.associate=(models)=>{
    user.hasMany(models.post,{foreignKey:'userId'});
    user.hasOne(models.profile,{foreignKey:'userId'});
};
return user;
}