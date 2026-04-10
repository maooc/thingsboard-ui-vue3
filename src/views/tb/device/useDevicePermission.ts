import { computed } from 'vue';
import { Authority } from '/@/enums/authorityEnum';
import { usePermission } from '/@/hooks/web/usePermission';

/**
 * 设备管理权限控制 Composable
 *
 * 提供设备模块相关的权限判断方法，统一封装权限逻辑
 * 便于维护和复用，避免在模板和业务逻辑中散落权限判断
 */
export function useDevicePermission() {
  const { hasPermission } = usePermission();

  /**
   * 是否为租户管理员
   */
  const isTenantAdmin = computed(() => hasPermission(Authority.TENANT_ADMIN));

  /**
   * 是否为客户用户
   */
  const isCustomerUser = computed(() => hasPermission(Authority.CUSTOMER_USER));

  /**
   * 是否可添加设备
   * 租户管理员可以添加设备
   */
  const canAddDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可编辑设备
   * 租户管理员可以编辑设备
   */
  const canEditDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可删除设备
   * 租户管理员可以删除设备
   */
  const canDeleteDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可导入设备
   * 租户管理员可以导入设备
   */
  const canImportDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可分配设备给客户
   * 租户管理员可以分配设备给客户
   */
  const canAssignDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可取消分配设备
   * 租户管理员可以取消分配设备
   */
  const canUnassignDevice = computed(() => isTenantAdmin.value);

  /**
   * 是否可将设备设为公开
   * 租户管理员可以将设备设为公开
   */
  const canSetDevicePublic = computed(() => isTenantAdmin.value);

  /**
   * 是否可管理设备凭证
   * 租户管理员和客户用户都可以管理设备凭证
   */
  const canManageCredentials = computed(() => isTenantAdmin.value || isCustomerUser.value);

  /**
   * 是否可查看客户列
   * 租户管理员可以查看客户列
   */
  const canViewCustomerColumn = computed(() => isTenantAdmin.value);

  /**
   * 是否可查看公开状态列
   * 租户管理员可以查看公开状态列
   */
  const canViewPublicColumn = computed(() => isTenantAdmin.value);

  /**
   * 判断设备是否可以分配给客户
   * 租户管理员且设备未被分配时才可以分配
   */
  function canAssignToCustomer(customerTitle?: string): boolean {
    return isTenantAdmin.value && !customerTitle;
  }

  /**
   * 判断设备是否可以取消分配
   * 租户管理员且设备已被分配时才可以取消分配
   */
  function canUnassignFromCustomer(customerTitle?: string): boolean {
    return isTenantAdmin.value && !!customerTitle;
  }

  /**
   * 判断设备是否可以设为公开
   * 租户管理员且设备未被分配时才可以设为公开
   */
  function canSetPublic(customerTitle?: string): boolean {
    return isTenantAdmin.value && !customerTitle;
  }

  return {
    // 基础权限状态
    isTenantAdmin,
    isCustomerUser,

    // 设备操作权限
    canAddDevice,
    canEditDevice,
    canDeleteDevice,
    canImportDevice,
    canAssignDevice,
    canUnassignDevice,
    canSetDevicePublic,
    canManageCredentials,

    // 列显示权限
    canViewCustomerColumn,
    canViewPublicColumn,

    // 带参数的方法
    canAssignToCustomer,
    canUnassignFromCustomer,
    canSetPublic,

    // 底层权限方法（用于扩展）
    hasPermission,
  };
}

export type UseDevicePermissionReturn = ReturnType<typeof useDevicePermission>;
