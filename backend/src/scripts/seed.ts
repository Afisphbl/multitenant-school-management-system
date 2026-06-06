import { DataSource } from 'typeorm';
import { User, UserRole } from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';

async function seed() {
  const dataSource = new DataSource({
    type: 'better-sqlite3',
    database: 'sql_app.db',
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: true,
  });

  await dataSource.initialize();

  const userRepository = dataSource.getRepository(User);

  const existingAdmin = await userRepository.findOne({ where: { email: 'admin@example.com' } });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('adminpassword', 10);
    const admin = userRepository.create({
      email: 'admin@example.com',
      hashedPassword,
      fullName: 'System Admin',
      role: UserRole.MINISTRY_ADMIN,
      isActive: true,
    });
    await userRepository.save(admin);
    console.log('Admin user created');
  } else {
    console.log('Admin user already exists');
  }

  await dataSource.destroy();
}

seed().catch(err => console.error(err));
