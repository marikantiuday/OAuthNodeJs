import { DataTypes } from 'sequelize';
import dbConnection from '../../config/db.config.mjs';

const OAuthUser = dbConnection.define('oauth_user', {
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey:true
    },
    full_name: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: {
            len: {
                args: [0, 100],
                msg: "Full name shouldn't be more than 100 characters"
            }
        },
    },
    mobile: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    user_type: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        defaultValue: 0,
        comment: "0-student, 1-parent, 2-teacher, 3-school, 4-admin, 5-internal-user",
        validate: {
            isIn: {
                args: [[0, 1, 2, 3, 4, 5]],
                msg: "Invalid user type",
            }
        }
    },
    status: {
        type: DataTypes.SMALLINT,
        allowNull: true,
        defaultValue: 1,
        comment: "0 - Inactive, 1 - Active",
        validate: {
            isIn: {
                args: [[0, 1]],
                msg: "Status must be either 0 (Inactive) or 1 (Active).",
            }
        },
    },
    role: {
        type: DataTypes.BIGINT,
        allowNull: true,
        defaultValue: 0,
    },
    isValid: {
        type: DataTypes.SMALLINT,
        defaultValue: 0,
        validate: {
            isIn: {
                args: [[0, 1]],
            },
        },
    },
    accessToken: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    refreshToken: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    sequelize: dbConnection,
    tableName: 'oauth_user',
    timestamps: false, // set to true if you want createdAt/updatedAt
});

export default OAuthUser;
