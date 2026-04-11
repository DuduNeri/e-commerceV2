import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../../config";
import { IUserAttributes } from "../interfaces/user.interfaces";

interface UserCreationAttributes extends Optional<
    IUserAttributes,
    "id" | "role" | "phone" | "avatar_url" | "is_email_verified" | "status" | "created_at" | "updated_at"
> { }

class User extends Model<IUserAttributes, UserCreationAttributes>
    implements IUserAttributes {

    public id!: string;
    public name!: string;
    public email!: string;
    public password!: string;

    public role!: "admin" | "seller" | "customer";
    public phone?: string;
    public avatar_url?: string;

    public is_email_verified!: boolean;
    public status!: "active" | "suspended" | "banned";

    public readonly created_at!: Date;
    public readonly updated_at!: Date;
}

User.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING(120),
            allowNull: false
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true
        },

        password: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        role: {
            type: DataTypes.ENUM("admin", "seller", "customer"),
            defaultValue: "customer"
        },

        phone: {
            type: DataTypes.STRING(20)
        },

        avatar_url: {
            type: DataTypes.TEXT
        },

        is_email_verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },

        status: {
            type: DataTypes.ENUM("active", "suspended", "banned"),
            defaultValue: "active"
        }
    },
    {
        sequelize,
        tableName: "users",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

export default User;