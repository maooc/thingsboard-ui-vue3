import { computed, type ComputedRef } from 'vue';
import { usePermission } from '/@/hooks/web/usePermission';
import { Authority } from '/@/enums/authorityEnum';
import { useUserStore } from '/@/store/modules/user';

export interface DevicePermission {
  canAddDevice: ComputedRef<boolean>;
  canEditDevice: ComputedRef<boolean>;
  canImportDevice: ComputedRef<boolean>;
  canDeleteDevice: ComputedRef<boolean>;
  canAssignDevice: ComputedRef<boolean>;
  canUnassignDevice: ComputedRef<boolean>;
  canSetPublic: ComputedRef<boolean>;
  canManageCredentials: ComputedRef<boolean>;
  canViewCustomerColumn: ComputedRef<boolean>;
  canViewPublicColumn: ComputedRef<boolean>;
  isTenantAdmin: ComputedRef<boolean>;
  isCustomerUser: ComputedRef<boolean>;
}

export function useDevicePermission(): DevicePermission {
  const { hasPermission } = usePermission();
  const userStore = useUserStore();

  const isTenantAdmin = computed(() => hasPermission(Authority.TENANT_ADMIN));
  const isCustomerUser = computed(() => hasPermission(Authority.CUSTOMER_USER));

  const canAddDevice = computed(() => isTenantAdmin.value);
  const canEditDevice = computed(() => isTenantAdmin.value);
  const canImportDevice = computed(() => isTenantAdmin.value);
  const canDeleteDevice = computed(() => isTenantAdmin.value);
  const canAssignDevice = computed(() => isTenantAdmin.value);
  const canUnassignDevice = computed(() => isTenantAdmin.value);
  const canSetPublic = computed(() => isTenantAdmin.value);
  const canManageCredentials = computed(() => true);
  const canViewCustomerColumn = computed(() => isTenantAdmin.value);
  const canViewPublicColumn = computed(() => isTenantAdmin.value);

  return {
    canAddDevice,
    canEditDevice,
    canImportDevice,
    canDeleteDevice,
    canAssignDevice,
    canUnassignDevice,
    canSetPublic,
    canManageCredentials,
    canViewCustomerColumn,
    canViewPublicColumn,
    isTenantAdmin,
    isCustomerUser,
  };
}

export function useDeviceActionPermission() {
  const permission = useDevicePermission();

  function canEditDeviceAction(record: Recordable): boolean {
    return permission.canEditDevice.value;
  }

  function canSetPublicAction(record: Recordable): boolean {
    return permission.canSetPublic.value && !record.customerTitle;
  }

  function canAssignDeviceAction(record: Recordable): boolean {
    return permission.canAssignDevice.value && !record.customerTitle;
  }

  function canUnassignDeviceAction(record: Recordable): boolean {
    return permission.canUnassignDevice.value && !!record.customerTitle;
  }

  function canDeleteDeviceAction(record: Recordable): boolean {
    return permission.canDeleteDevice.value;
  }

  function canManageCredentialsAction(record: Recordable): boolean {
    return permission.canManageCredentials.value;
  }

  return {
    ...permission,
    canEditDeviceAction,
    canSetPublicAction,
    canAssignDeviceAction,
    canUnassignDeviceAction,
    canDeleteDeviceAction,
    canManageCredentialsAction,
  };
}

export function createDeviceActionColumn(
  t: (key: string) => string,
  handlers: {
    handleAssignToPublic: (record: Recordable) => void;
    handleAssignCustomer: (record: Recordable) => void;
    handleUnAssignFromCustomer: (record: Recordable) => void;
    handleCredentials: (record: Recordable) => void;
    handleDelete: (record: Recordable) => void;
  },
) {
  const { canSetPublicAction, canAssignDeviceAction, canUnassignDeviceAction, canDeleteDeviceAction, canManageCredentialsAction } = useDeviceActionPermission();

  return {
    width: 160,
    actions: (record: Recordable) => [
      {
        icon: 'ant-design:share-alt-outlined',
        title: t('tb.device.action.setPublic'),
        ifShow: canSetPublicAction(record),
        onClick: () => handlers.handleAssignToPublic(record),
      },
      {
        icon: 'ant-design:contacts-outlined',
        title: t('tb.device.action.assignCustomer'),
        ifShow: canAssignDeviceAction(record),
        onClick: () => handlers.handleAssignCustomer(record),
      },
      {
        icon: 'ant-design:rollback-outlined',
        title: t('tb.device.action.unassignCustomer'),
        ifShow: canUnassignDeviceAction(record),
        onClick: () => handlers.handleUnAssignFromCustomer(record),
      },
      {
        icon: 'ant-design:safety-outlined',
        title: t('tb.device.action.manageCredentials'),
        ifShow: canManageCredentialsAction(record),
        onClick: () => handlers.handleCredentials(record),
      },
      {
        icon: 'ant-design:delete-outlined',
        color: 'error',
        title: t('tb.device.action.delete'),
        ifShow: canDeleteDeviceAction(record),
        onClick: () => handlers.handleDelete(record),
      },
    ],
  };
}
